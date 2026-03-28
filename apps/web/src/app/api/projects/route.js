import sql from "@/app/api/utils/sql";

// Create a new project
export async function POST(request) {
  try {
    const body = await request.json();
    const {
      clientId,
      title,
      description,
      serviceType,
      status,
      budgetRange,
      startDate,
      endDate,
      technologies,
      imageUrl,
      liveUrl,
      isFeatured,
    } = body;

    // Validate required fields
    if (!title || !serviceType) {
      return Response.json(
        {
          error: "Missing required fields: title and serviceType are required",
        },
        { status: 400 },
      );
    }

    const result = await sql`
      INSERT INTO projects (
        client_id, 
        title, 
        description, 
        service_type, 
        status, 
        budget_range,
        start_date,
        end_date,
        technologies,
        image_url,
        live_url,
        is_featured,
        updated_at
      )
      VALUES (
        ${clientId || null}, 
        ${title}, 
        ${description || null}, 
        ${serviceType}, 
        ${status || "in_progress"}, 
        ${budgetRange || null},
        ${startDate || null},
        ${endDate || null},
        ${technologies || null},
        ${imageUrl || null},
        ${liveUrl || null},
        ${isFeatured || false},
        CURRENT_TIMESTAMP
      )
      RETURNING *
    `;

    return Response.json({
      success: true,
      project: result[0],
    });
  } catch (error) {
    console.error("Error creating project:", error);
    return Response.json(
      { error: "Failed to create project" },
      { status: 500 },
    );
  }
}

// Get all projects with optional filters
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const featured = searchParams.get("featured") === "true";
    const serviceType = searchParams.get("serviceType");
    const status = searchParams.get("status");
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");

    // Build query dynamically
    let queryString =
      "SELECT p.*, c.company_name FROM projects p LEFT JOIN clients c ON p.client_id = c.id WHERE 1=1";
    const params = [];
    let paramIndex = 1;

    if (featured) {
      queryString += ` AND p.is_featured = $${paramIndex}`;
      params.push(true);
      paramIndex++;
    }

    if (serviceType) {
      queryString += ` AND p.service_type = $${paramIndex}`;
      params.push(serviceType);
      paramIndex++;
    }

    if (status) {
      queryString += ` AND p.status = $${paramIndex}`;
      params.push(status);
      paramIndex++;
    }

    queryString += ` ORDER BY p.created_at DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
    params.push(limit, offset);

    const projects = await sql(queryString, params);

    // Get total count with same filters
    let countQuery = "SELECT COUNT(*) FROM projects WHERE 1=1";
    const countParams = [];
    let countParamIndex = 1;

    if (featured) {
      countQuery += ` AND is_featured = $${countParamIndex}`;
      countParams.push(true);
      countParamIndex++;
    }

    if (serviceType) {
      countQuery += ` AND service_type = $${countParamIndex}`;
      countParams.push(serviceType);
      countParamIndex++;
    }

    if (status) {
      countQuery += ` AND status = $${countParamIndex}`;
      countParams.push(status);
    }

    const countResult = await sql(countQuery, countParams);
    const total = parseInt(countResult[0].count);

    return Response.json({
      projects,
      total,
      limit,
      offset,
    });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return Response.json(
      { error: "Failed to fetch projects" },
      { status: 500 },
    );
  }
}
