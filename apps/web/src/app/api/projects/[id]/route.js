import sql from "@/app/api/utils/sql";

// Get a single project by ID
export async function GET(request, { params }) {
  try {
    const { id } = params;

    const result = await sql`
      SELECT p.*, c.company_name, c.contact_person 
      FROM projects p 
      LEFT JOIN clients c ON p.client_id = c.id 
      WHERE p.id = ${id}
    `;

    if (result.length === 0) {
      return Response.json({ error: "Project not found" }, { status: 404 });
    }

    return Response.json({ project: result[0] });
  } catch (error) {
    console.error("Error fetching project:", error);
    return Response.json({ error: "Failed to fetch project" }, { status: 500 });
  }
}

// Update a project
export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();

    // Build dynamic update query
    const updates = [];
    const values = [];
    let paramIndex = 1;

    const allowedFields = {
      clientId: "client_id",
      title: "title",
      description: "description",
      serviceType: "service_type",
      status: "status",
      budgetRange: "budget_range",
      startDate: "start_date",
      endDate: "end_date",
      technologies: "technologies",
      imageUrl: "image_url",
      liveUrl: "live_url",
      isFeatured: "is_featured",
    };

    for (const [jsField, dbField] of Object.entries(allowedFields)) {
      if (body[jsField] !== undefined) {
        updates.push(`${dbField} = $${paramIndex}`);
        values.push(body[jsField]);
        paramIndex++;
      }
    }

    if (updates.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    // Add updated_at
    updates.push(`updated_at = CURRENT_TIMESTAMP`);

    // Add id to values
    values.push(id);

    const query = `
      UPDATE projects 
      SET ${updates.join(", ")}
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const result = await sql(query, values);

    if (result.length === 0) {
      return Response.json({ error: "Project not found" }, { status: 404 });
    }

    return Response.json({
      success: true,
      project: result[0],
    });
  } catch (error) {
    console.error("Error updating project:", error);
    return Response.json(
      { error: "Failed to update project" },
      { status: 500 },
    );
  }
}

// Delete a project
export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    const result = await sql`
      DELETE FROM projects 
      WHERE id = ${id}
      RETURNING id
    `;

    if (result.length === 0) {
      return Response.json({ error: "Project not found" }, { status: 404 });
    }

    return Response.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting project:", error);
    return Response.json(
      { error: "Failed to delete project" },
      { status: 500 },
    );
  }
}
