"use client"

import * as React from "react"

// --- UI Primitives ---
import { Button } from "@/components/tiptap-ui-primitive/button"

// --- Icons ---
import { Expand, Collapse } from "@strapi/icons"

export function ExpandToggle({
  onChange,
  isExpanded,
}: any) {
  return (
    <Button
      onClick={onChange}
      data-style="ghost"
    >
      {isExpanded ? (
        <Collapse className="tiptap-button-icon" />
      ) : (
        <Expand className="tiptap-button-icon" />
      )}
    </Button>
  )
}
