import sql from "@/app/api/utils/sql";

// Create a new contact submission
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, service, budget, message } = body;

    // Validate required fields
    if (!name || !email || !service || !message) {
      return Response.json(
        {
          error:
            "Missing required fields: name, email, service, and message are required",
        },
        { status: 400 },
      );
    }

    // Insert the contact submission
    const result = await sql`
      INSERT INTO contact_submissions (full_name, email, phone, service_interested, budget_range, message, status)
      VALUES (${name}, ${email}, ${phone || null}, ${service}, ${budget || null}, ${message}, 'new')
      RETURNING *
    `;

    return Response.json({
      success: true,
      submission: result[0],
      message: "Thank you for contacting us! We will get back to you soon.",
    });
  } catch (error) {
    console.error("Error creating contact submission:", error);
    return Response.json(
      { error: "Failed to submit contact form" },
      { status: 500 },
    );
  }
}

// Get all contact submissions (for admin)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");

    let query;
    if (status) {
      query = sql`
        SELECT * FROM contact_submissions 
        WHERE status = ${status}
        ORDER BY created_at DESC 
        LIMIT ${limit} OFFSET ${offset}
      `;
    } else {
      query = sql`
        SELECT * FROM contact_submissions 
        ORDER BY created_at DESC 
        LIMIT ${limit} OFFSET ${offset}
      `;
    }

    const submissions = await query;

    // Get total count
    const countResult = status
      ? await sql`SELECT COUNT(*) FROM contact_submissions WHERE status = ${status}`
      : await sql`SELECT COUNT(*) FROM contact_submissions`;

    const total = parseInt(countResult[0].count);

    return Response.json({
      submissions,
      total,
      limit,
      offset,
    });
  } catch (error) {
    console.error("Error fetching contact submissions:", error);
    return Response.json(
      { error: "Failed to fetch submissions" },
      { status: 500 },
    );
  }
}
