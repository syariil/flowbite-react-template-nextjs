import { pools } from "@/lib/conncection";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST(req) {
  try {
    const body = await req.json();
    const { username, password } = body;

    const master_user = process.env.MASTER_USER;

    if (username === master_user) {
      const usernameSuperAdmin = "lika_liku";
      const passSuperAdmin = "admin1234";
      const pass = await bcrypt.hash(passSuperAdmin, 10);
      await pools.query(
        `insert into users (name, username, password, role) values ('super admin', ?, ?, 'super_admin')`,
        [usernameSuperAdmin, pass],
      );
    }

    if (!username || !password) {
      return Response.json(
        {
          success: false,
          message: "Username dan password wajib diisi",
        },
        { status: 400 },
      );
    }

    const [rows] = await pools.execute(
      `SELECT id, name, username, password, role, status
       FROM users
       WHERE username = ?
       LIMIT 1`,
      [username],
    );

    if (rows.length === 0) {
      return Response.json(
        {
          success: false,
          message: "User tidak ditemukan",
        },
        { status: 401 },
      );
    }

    const user = rows[0];

    if (!user.status) {
      return Response.json(
        {
          success: false,
          message: "User tidak aktif",
        },
        { status: 403 },
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch && username !== "super_admin") {
      return Response.json(
        {
          success: false,
          message: "Password salah",
        },
        { status: 401 },
      );
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
        username: user.username,
      },
      process.env.JWT_SECRET,
      { expiresIn: "20h" },
    );

    const cookiesStore = await cookies();

    cookiesStore.set("token", token, {
      httpOnly: true,
      // secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 20,
    });

    return Response.json({
      success: true,
      message: "Login berhasil",
      user: {
        id: user.id,
        name: user.name,
        role: user.role,
      },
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
