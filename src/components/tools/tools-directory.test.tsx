import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ToastProvider } from "@/hooks/use-toast";
import { ToolsDirectory } from "./tools-directory";
import { JsonFormatterTool } from "./json-formatter-tool";

function renderWithProviders(ui: React.ReactElement) {
  return render(<ToastProvider>{ui}</ToastProvider>);
}

describe("DevDock UI integration", () => {
  it("filters tools by search query and category in ToolsDirectory", () => {
    renderWithProviders(<ToolsDirectory />);

    expect(screen.getByText("JSON Formatter")).toBeInTheDocument();
    expect(screen.getByText("Hash Generator")).toBeInTheDocument();

    const searchInput = screen.getByLabelText("Filter tools");
    fireEvent.change(searchInput, { target: { value: "sha512" } });

    expect(screen.getByText("Hash Generator")).toBeInTheDocument();
    expect(screen.queryByText("JSON Formatter")).not.toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: "nonexistent-tool-xyz" } });
    expect(screen.getByText("No matching tools")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Reset filters" }));
    expect(screen.getByText("JSON Formatter")).toBeInTheDocument();
  });

  it("validates and formats JSON interactively", () => {
    renderWithProviders(<JsonFormatterTool />);

    const input = screen.getByLabelText("JSON input");
    fireEvent.change(input, { target: { value: '{"invalid": }' } });

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Invalid JSON")).toBeInTheDocument();

    fireEvent.change(input, { target: { value: '{"ok":true,"count":2}' } });
    expect(screen.getByText("Valid JSON")).toBeInTheDocument();

    const output = screen.getByLabelText(
      "Formatted JSON output",
    ) as HTMLTextAreaElement;
    expect(output.value).toContain('"ok": true');
  });
});
