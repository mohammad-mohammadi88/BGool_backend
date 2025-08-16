import type { MyRequestHandler } from "../types/requestHandler.js";
import { auth, validation } from "../middlewares/index.js";
import { teamStore } from "../db/index.js";
import { Team } from "../db/prisma.js";
import { UpdateTeamBody } from "../types/team.js";
import { updateTeamSchema } from "../validation/team.js";

// create team
const createTeamCTRL: MyRequestHandler<null, Team> = async (req, res) => {
    const id = req.user.id;
    const existingTeam = await teamStore.getTeam(id);
    if (typeof existingTeam === "string")
        return res.status(500).send(existingTeam);
    if (existingTeam) return res.status(409).send("This team already exists");

    const team = await teamStore.addTeam({
        tactic: "4-3-3",
        userId: id,
    });
    if (typeof team === "string") return res.status(500).send(team);
    res.status(201).json(team);
};
export const createTeamHandler: any[] = [auth, createTeamCTRL];

// get team with userId
const getTeamCTRL: MyRequestHandler<null, Team> = async (req, res) => {
    const id = req.user.id;
    const team = await teamStore.getTeam(id);
    if (!team) return res.status(404).send(`There is no team with id #${id}`);
    if (typeof team === "string") return res.status(500).send(team);
    res.status(200).json(team);
};
export const getTeamHandler: any[] = [auth, getTeamCTRL];

// update team
const updateTeamCTRL: MyRequestHandler<null, Team, UpdateTeamBody> = async (
    req,
    res
) => {
    const id = req.user.id;
    if (!req.body || Object.keys(req.body).length === 0)
        return res.status(400).send("please send fields to update");
    const team = await teamStore.editTeam(id, req.body);
    if (typeof team === "string") return res.status(500).send(team);
    res.status(200).json(team);
};
export const updateTeamHandler: any[] = [
    auth,
    validation(updateTeamSchema),
    updateTeamCTRL,
];
