// Trvalá vazba původních čísel epizod na identifikátory z RSS.
const knownPodcastGuids = {
  "76": "f25587a4-b807-4746-a89c-fd57c3ee0597",
  "75": "c8c62b0c-9002-4606-bd3c-59ab4d58cecd",
  "74": "fd276b95-cde1-44b2-b6f3-8d70ab0d37bc",
  "73": "2b2e3573-00c9-4804-808f-653dae693bb5",
  "72": "a0800e4f-1278-4f66-92a4-de005de6aa18",
  "71": "8ff70d46-3d6b-4487-a799-5350bb74b1d9",
  "70": "b923c400-046c-47e9-9197-ccbbad783f93",
  "69": "0c0415df-907b-43e4-8c71-51c8a24fa8fa",
  "68": "1274c445-c53e-4a7d-a48b-d44215f7b3b9",
  "67": "788b571d-3a90-4ed9-823b-7c8b4369c517",
  "66": "03cc5e4f-fc10-42ac-8c6c-475b8d6dbf51",
  "65": "87fb846a-5db7-4373-bbe4-b007f6c9435a",
  "64": "c18d2307-d37a-4fb6-85a7-3cf0358039f1",
  "63": "a25d9f03-103d-4dc5-9bbc-2f90ca32b861",
  "62": "011a3721-d403-4319-8c41-09350fe4758f",
  "61": "ce6ad85d-87a4-4cb9-9dfd-b924ae7fae5b",
  "60": "ba8bf629-c51b-45f1-b7a6-357ce9849f15",
  "59": "76b9ca93-800b-4290-97a0-8d287fbaca7f",
  "58": "9b489ce7-a93f-4f55-a3f4-4369b00fe477",
  "57": "969a190c-b304-4da8-b4ec-ea4523120a9d",
  "56": "6252af3f-b09f-45fa-bed8-a96fcb8ddfde",
  "55": "713138e6-7c1b-48c1-9bb1-ab0bf705bcd8",
  "54": "ff3f5616-886f-4e38-9817-f4767b6d8288",
  "53": "dfff54be-a4a3-4bf4-87d2-f5f12aaeae44",
  "52": "aca644b2-0068-410a-b252-874982aa5e1f",
  "51": "744665b4-3a98-43a4-9945-37a8e006fc40",
  "50": "72ce7380-49a7-43e2-859d-24ecc679c606",
  "49": "c90eeb97-93ad-41e1-b392-0763eb10addb",
  "48": "586419eb-73b8-4ff5-ab40-befcf1bc17d0",
  "47": "0b6841c8-1a83-4952-9718-ec819334585f",
  "46": "c59c291e-4068-442d-8d43-2725d5f66726",
  "45": "015991f6-dd9e-44c3-aeca-4396a5663105",
  "44": "40bf37f6-c87d-4883-a03e-eb501a22f644",
  "43": "7f3aa14a-9953-49de-aba3-b127550c0f6e",
  "42": "8367dc00-7b47-4668-90b0-529d41c0e359",
  "41": "24ecfc06-7104-4fd0-9885-3028faea3051",
  "40": "08fd2774-ae59-4a82-97f8-eaf187395056",
  "39": "59c2438c-ad5c-4e31-bc79-326094cef2be",
  "38": "3960a728-e17e-45ff-8054-fb414f317dfb",
  "37": "5e705858-ccdf-45ff-b281-2d37dca6e0fa",
  "36": "e1850d73-5cec-49fa-b52a-3fbada3ca9b8",
  "35": "0e0e814d-e861-4643-91b5-9f591b9fafda",
  "34": "078ae710-8d6c-4a9f-81c0-756c740596bd",
  "33": "f1914c96-7662-4a8b-b5a7-2eb644d3e212",
  "32": "f594d657-79b9-4b1e-822a-9e94ec964b72",
  "31": "d67c499f-400d-48ef-9e8b-ce9418c29863",
  "30": "c035e48e-2468-4efa-b81f-caa15c8c4de7",
  "29": "af19a275-ac67-4b05-a044-4945c91d58c6",
  "28": "c2f6ac83-0277-4a33-8f39-641bff8d6c5e",
  "27": "247bff6e-d3bc-475f-87a1-dd2f78d22c2d",
  "26": "ff0054f9-7eaf-484d-bc46-ff5e22c1cd78",
  "25": "2d3e6dd8-34d1-4d13-bbc0-a4beedd627f4",
  "24": "c9e444ce-6ac6-49f8-93bf-b120a2fb8249",
  "23": "488a9078-8d0e-4da9-bf0f-d6b32d2d205a",
  "22": "36d070e0-96f0-4e80-8e3d-a6212c44f80f",
  "21": "ff2204e3-445f-445d-a5c6-8d02ad32709e",
  "20": "1f623bfb-0680-4dec-8260-f004c70444bd",
  "19": "678d488f-251b-415f-867f-63e7ca3b7298",
  "18": "ed1e77c2-b26d-4afd-a3da-9856d549a08f",
  "17": "c2fe0259-a163-4c90-b661-a259ee36820b",
  "16": "877621d9-9985-4722-8bef-d49b1fc1711f",
  "15": "278ada30-52a4-42ec-8adb-011f83bededc",
  "14": "aba10897-7c66-425e-9681-9673804c445d",
  "13": "98a547ba-b49d-4dd2-9533-5d240e77739f",
  "12": "97d17bf4-a56e-47a3-a58e-e1543e4b9fad",
  "11": "3893ccd9-5ba0-490c-990d-ef8df797296c",
  "10": "057fc20a-9367-420d-b48a-e96401d99bb4",
  "9": "790b90f6-e259-4cf8-9faf-15e75d287efe",
  "8": "73a33976-6f2f-434d-b91f-a05378666437",
  "7": "594e77d9-d6e6-43fe-bcc6-6806c9fa9b6f",
  "6": "9a9f6387-4b40-4787-b44a-4d36c5d7e4c4",
  "5": "9ad3d9ba-a1cf-4c88-bf48-afe5d39573c4",
  "4": "9eeeb9e2-ed3b-418f-ab7e-e8e5768a7d49",
  "3": "9d41c352-4ad8-42e2-ae64-b7a4ac733de4",
  "2": "7b492f8d-a4eb-4213-9d2b-1a2adf59ba73",
  "1": "763ae6ee-2028-4391-bfc6-d066320cbd76"
};
const knownPodcastNumbers = new Map(Object.entries(knownPodcastGuids).map(([number, guid]) => [guid, Number(number)]));
function podcastEpisodeNumber(item) {
  const guid = item.getElementsByTagName('guid')[0]?.textContent.trim();
  if (!guid) return null;
  if (knownPodcastNumbers.has(guid)) return knownPodcastNumbers.get(guid);
  const tag = item.getElementsByTagNameNS('http://www.itunes.com/dtds/podcast-1.0.dtd', 'episode')[0]?.textContent.trim();
  const title = item.getElementsByTagName('title')[0]?.textContent || '';
  const match = title.match(/^\s*(\d+)\./);
  const titleNumber = match ? Number(match[1]) : null;
  const tagNumber = /^\d+$/.test(tag || '') ? Number(tag) : null;
  if (tagNumber && titleNumber && tagNumber !== titleNumber) return null;
  const number = tagNumber || titleNumber;
  return Number.isSafeInteger(number) && number > 76 ? number : null;
}
function podcastEpisodeItems(items) {
  const result = new Map();
  const duplicates = new Set();
  for (const item of items) {
    const number = podcastEpisodeNumber(item);
    if (!number || duplicates.has(number)) continue;
    if (result.has(number)) { result.delete(number); duplicates.add(number); }
    else result.set(number, item);
  }
  return result;
}

// Nové odkazy nesou GUID přímo v URL; původní adresy zůstávají platné.
function podcastEpisodeUrl(item, number, slug) {
  const params = new URLSearchParams({ num: String(number), slug });
  if (!knownPodcastGuids[number]) {
    const guid = item.getElementsByTagName('guid')[0]?.textContent.trim();
    if (guid) params.set('guid', guid);
  }
  return `episode.html?${params.toString()}`;
}
function podcastEpisodeByGuid(items, guid) {
  const matches = Array.from(items).filter(item => item.getElementsByTagName('guid')[0]?.textContent.trim() === guid);
  return matches.length === 1 ? matches[0] : null;
}
