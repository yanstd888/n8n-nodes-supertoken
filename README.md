# n8n-nodes-supertoken

n8n community node for [SUPERTOKEN](https://supertoken.id) — prepaid AI API credits
(not crypto) behind one OpenAI-compatible API key. Buy quota once, spend it across
the models in the SUPERTOKEN catalog; no subscription and no auto-billing.

> Disclosure: this package is maintained by Yan ([@yanstd888](https://github.com/yanstd888)),
> who runs SUPERTOKEN.

## Installation

Follow the [n8n community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).
On a self-hosted instance: **Settings → Community Nodes → Install**, enter
`n8n-nodes-supertoken`, and confirm.

## Credentials

Create a **SUPERTOKEN API** credential with:

| Field | Value |
| --- | --- |
| API Key | Your key from [supertoken.id](https://supertoken.id), sent as `Authorization: Bearer <key>` |
| Base URL | `https://api.supertoken.id/v1` (default; change only if you proxy the API) |

Saving the credential tests it with `GET /models`.

## Nodes

### SUPERTOKEN Chat Model

A Chat Model sub-node for the **AI Agent**, **Basic LLM Chain**, and other root
nodes that accept a chat model. Connect it to the **Model** input, pick the
credential, and set **Model** to a SUPERTOKEN model ID, for example
`supertoken/glm-5.3-flash`. See supertoken.id for the current catalog. Optional
**Sampling Temperature** and **Maximum Number of Tokens** are under **Options**.

### SUPERTOKEN

A regular node with two resources:

- **Chat → Message a Model** — `POST /chat/completions`. Set **Model** and
  **Messages** (a JSON array of `role`/`content` objects in OpenAI chat format).
- **Model → Get Many** — `GET /models`, lists the models your key can call.

## Example

1. Add an **AI Agent** node.
2. On its **Model** connector, choose **SUPERTOKEN Chat Model**.
3. Create the **SUPERTOKEN API** credential and set the model, e.g. `supertoken/glm-5.3-flash`.
4. Run the workflow.

## Compatibility

Requires an n8n version that ships the AI node SDK (`@n8n/ai-node-sdk` peer
dependency) so community Chat Model sub-nodes can connect to the AI Agent.

## Resources

- [SUPERTOKEN](https://supertoken.id)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)

## License

[MIT](LICENSE)
