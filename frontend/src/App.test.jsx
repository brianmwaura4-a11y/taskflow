import { render, screen } from "@testing-library/react";
import App from "./App";
import { describe, it, expect } from "vitest";

describe("TaskFlow App", () => {
    it("renders the dashboard welcome heading", () => {
        render(<App />);

        expect(screen.getByRole("heading", { name: /welcome back/i })).toBeInTheDocument();
    });

    it("renders the Recent Tasks section", () => {
        render(<App />);

        expect(screen.getByRole("heading", { name: /recent tasks/i })).toBeInTheDocument();
    });
    it("renders the Quick Add Task section", () => {
        render(<App />);

        expect(screen.getByRole("heading", { name: /quick add task/i })).toBeInTheDocument();
    });
});
