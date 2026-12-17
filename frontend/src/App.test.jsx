import { render, screen } from "@testing-library/react";
import App from "./App";
import { describe, it, expect } from "vitest";

describe("TaskFlow App", () => {
    it("renders the TaskFlow heading", () => {
        render(<App />);

        expect(screen.getByRole("heading", { name: /taskflow/i })).toBeInTheDocument();
    });

    it("renders the Get Started button", () => {
        render(<App />);

        expect(screen.getByRole("button", { name: /get started/i })).toBeInTheDocument();
    });
});
