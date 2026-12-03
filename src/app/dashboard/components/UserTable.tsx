import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  EllipsisVertical,
  Eye,
  KeyRound,
  Mail,
  Settings,
  ShieldCheck,
  Trash2,
  User,
  UserRoundPen,
  UserX,
} from "lucide-react";

const USERS = [
  {
    id: "USR-001",
    name: "John Doe",
    email: "john@gmail.com",
    status: "Active",
    role: "Admin",
  },
  {
    id: "USR-002",
    name: "Sarah Wilson",
    email: "sarah@gmail.com",
    status: "Pending",
    role: "User",
  },
  {
    id: "USR-003",
    name: "Michael Brown",
    email: "michael@gmail.com",
    status: "Active",
    role: "Editor",
  },
  {
    id: "USR-004",
    name: "Emily Davis",
    email: "emily@gmail.com",
    status: "Inactive",
    role: "User",
  },
  {
    id: "USR-005",
    name: "David Miller",
    email: "david@gmail.com",
    status: "Active",
    role: "User",
  },
  {
    id: "USR-006",
    name: "Jessica Taylor",
    email: "jessica@gmail.com",
    status: "Pending",
    role: "Editor",
  },
  {
    id: "USR-007",
    name: "Robert Anderson",
    email: "robert@gmail.com",
    status: "Active",
    role: "Admin",
  },
  {
    id: "USR-008",
    name: "Olivia Thomas",
    email: "olivia@gmail.com",
    status: "Suspended",
    role: "User",
  },
  {
    id: "USR-009",
    name: "Daniel Martin",
    email: "daniel@gmail.com",
    status: "Active",
    role: "Editor",
  },
  {
    id: "USR-010",
    name: "Sophia White",
    email: "sophia@gmail.com",
    status: "Inactive",
    role: "User",
  },
];

function UserActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <EllipsisVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Manage User</DropdownMenuLabel>

        <DropdownMenuGroup>
          <DropdownMenuItem>
            <Eye /> View Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <UserRoundPen /> Edit User
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Mail /> Send Email
          </DropdownMenuItem>
          <DropdownMenuItem>
            <ShieldCheck /> Change Role
          </DropdownMenuItem>
          <DropdownMenuItem>
            <KeyRound /> Reset Password
          </DropdownMenuItem>
          <DropdownMenuItem>
            <User /> Verify Account
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem>
          <UserX /> Suspend User
        </DropdownMenuItem>
        <DropdownMenuItem variant="destructive">
          <Trash2 /> Delete User
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function UserTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Users</CardTitle>
        <CardDescription>Manage and monitor registered users.</CardDescription>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {USERS.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {user.id}
                </TableCell>

                <TableCell className="font-medium">{user.name}</TableCell>

                <TableCell className="text-muted-foreground">
                  {user.email}
                </TableCell>

                <TableCell>
                  <Badge variant="outline">{user.role}</Badge>
                </TableCell>

                <TableCell>
                  <Badge
                    variant={
                      user.status === "Active"
                        ? "default"
                        : user.status === "Pending"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {user.status}
                  </Badge>
                </TableCell>

                <TableCell className="text-right">
                  <UserActions />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="mt-4 text-sm text-muted-foreground">
          Showing {USERS.length} users
        </div>
      </CardContent>
    </Card>
  );
}
