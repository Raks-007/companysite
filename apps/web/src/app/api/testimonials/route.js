import sql from "@/app/api/utils/sql";

// Create a new testimonial
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      clientId,
      clientName,
      companyName,
      rating,
      testimonialText,
      avatarUrl,
      isFeatured,
    } = body;

    // Validate required fields
    if (!clientName || !testimonialText || !rating) {
      return Response.json(
        {
          error:
            "Missing required fields: clientName, testimonialText, and rating are required",
        },
        { status: 400 },
      );
    }

    // Validate rating range
    if (rating < 1 || rating > 5) {
      return Response.json(
        { error: "Rating must be between 1 and 5" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO testimonials (client_id, client_name, company_name, rating, testimonial_text, avatar_url, is_featured)
      VALUES (${clientId || null}, ${clientName}, ${companyName || null}, ${rating}, ${testimonialText}, ${avatarUrl || null}, ${isFeatured || false})
      RETURNING *
    `;

    return Response.json({
      success: true,
      testimonial: result[0],
    });
  } catch (error) {
    console.error("Error creating testimonial:", error);
    return Response.json(
      { error: "Failed to create testimonial" },
      { status: 500 },
    );
  }
}

// Get all testimonials with optional filters
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get("featured") === "true";
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");

    let query;
    if (featured) {
      query = sql`
        SELECT t.*, c.company_name as client_company 
        FROM testimonials t 
        LEFT JOIN clients c ON t.client_id = c.id 
        WHERE t.is_featured = true
        ORDER BY t.created_at DESC 
        LIMIT ${limit} OFFSET ${offset}
      `;
    } else {
      query = sql`
        SELECT t.*, c.company_name as client_company 
        FROM testimonials t 
        LEFT JOIN clients c ON t.client_id = c.id 
        ORDER BY t.created_at DESC 
        LIMIT ${limit} OFFSET ${offset}
      `;
    }

    const testimonials = await query;

    // Get total count
    const countResult = featured
      ? await sql`SELECT COUNT(*) FROM testimonials WHERE is_featured = true`
      : await sql`SELECT COUNT(*) FROM testimonials`;

    const total = parseInt(countResult[0].count);

    return Response.json({
      testimonials,
      total,
      limit,
      offset,
    });
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return Response.json(
      { error: "Failed to fetch testimonials" },
      { status: 500 },
    );
  }
}
