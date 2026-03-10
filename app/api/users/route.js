import { pools } from "@/lib/conncection";
import bcrypt from "bcrypt";

export async function GET() {
  try {
    const [rows] = await pools.execute(`
                select * from users order by id desc            
            `);

    const users = rows.map((u) => ({
      id: u.id,
      username: u.username,
      role: u.role,
      name: u.name,
    }));

    return Response.json({
      success: true,
      data: users,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { username, password, role, name } = body;

    if (!username || !password) {
      return Response.json({
        success: false,
        message: "Username dan Password wajib di isi!",
      });
    }

    const hased = await bcrypt.hash(password, 10);
    await pools.execute(
      `insert into users (username, password, role, name) values (?, ?, ?, ?)`,
      [username, hased, role, name],
    );

    return Response.json({
      success: true,
      message: "user berhasil dibuat",
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}

export async function PUT(req) {
  try {
    const body = await req.json();
    const { id, username, password, name, role } = body;

    const pass_users = await pools.query(
      `select password from users where id = ?`,
      [id],
    );

    const new_pass =
      password === undefined
        ? pass_users[0][0].password
        : await bcrypt.hash(password, 10);

    await pools.execute(
      `update users set username = ?,  password = ?, name = ?, role = ? where id = ?`,
      [username, new_pass, name, role, id],
    );

    return Response.json({
      success: true,
      message: "User berhasil diupdate",
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    await pools.execute(`delete from users where id = ?`, [id]);

    return Response.json({
      success: true,
      message: "user berhasil dihapus",
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: error.message,
    });
  }
}
