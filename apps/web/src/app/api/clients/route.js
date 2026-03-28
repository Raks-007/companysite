import sql from "@/app/api/utils/sql";

// Create a new client
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      companyName,
      contactPerson,
      email,
      phone,
      website,
      industry,
      status,
      notes,
    } = body;

    // Validate required fields
    if (!companyName) {
      return Response.json(
        { error: "Missing required field: companyName is required" },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO clients (company_name, contact_person, email, phone, website, industry, status, notes, updated_at)
      VALUES (${companyName}, ${contactPerson || null}, ${email || null}, ${phone || null}, ${website || null}, ${industry || null}, ${status || "active"}, ${notes || null}, CURRENT_TIMESTAMP)
      RETURNING *
    `;

    return Response.json({
      success: true,
      client: result[0],
    });
  } catch (error) {
    console.error("Error creating client:", error);
    return Response.json({ error: "Failed to create client" }, { status: 500 });
  }
}

// Get all clients with optional filters
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const industry = searchParams.get("industry");
    const search = searchParams.get("search");
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");

    // Build query dynamically
    let queryString = "SELECT * FROM clients WHERE 1=1";
    const params = [];
    let paramIndex = 1;

    if (status) {
      queryString += ` AND status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    if (industry) {
      queryString += ` AND industry = $${paramIndex}`;
      params.push(industry);
      paramIndex++;
    }

    if (search) {
      queryString += ` AND (LOWER(company_name) LIKE LOWER($${paramIndex}) OR LOWER(contact_person) LIKE LOWER($${paramIndex}))`;
      params.push(`%${search}%`);
      paramIndex++;
    }

    queryString += ` ORDER BY created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const clients = await sql(queryString, params);

    // Get total count with same filters
    let countQuery = "SELECT COUNT(*) FROM clients WHERE 1=1";
    const countParams = [];
    let countParamIndex = 1;

    if (status) {
      countQuery += ` AND status = $${countParamIndex}`;
      countParams.push(status);
      countParamIndex++;
    }

    if (industry) {
      countQuery += ` AND industry = $${countParamIndex}`;
      countParams.push(industry);
      countParamIndex++;
    }

    if (search) {
      countQuery += ` AND (LOWER(company_name) LIKE LOWER($${countParamIndex}) OR LOWER(contact_person) LIKE LOWER($${countParamIndex}))`;
      countParams.push(`%${search}%`);
    }

    const countResult = await sql(countQuery, countParams);
    const total = parseInt(countResult[0].count);

    return Response.json({
      clients,
      total,
      limit,
      offset,
    });
  } catch (error) {
    console.error("Error fetching clients:", error);
    return Response.json({ error: "Failed to fetch clients" }, { status: 500 });
  }
}
