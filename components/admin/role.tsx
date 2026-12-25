"use client";

import { createContext, useContext } from "react";
import type { Role } from "@/lib/roles";

const RoleContext = createContext<Role>("marketing");
export const RoleProvider = RoleContext.Provider;

/** True for a master admin. It only hides buttons: the server and the database check every action again. */
export const useIsMaster = () => useContext(RoleContext) === "master";
