bplist00�_WebMainResource�	
^WebResourceURL_WebResourceTextEncodingName_WebResourceData_WebResourceMIMEType_WebResourceFrameName_file:///index.htmlUutf-8O<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta http-equiv="Content-Style-Type" content="text/css">
  <title></title>
  <meta name="Generator" content="Cocoa HTML Writer">
  <meta name="CocoaVersion" content="2575.7">
  <style type="text/css">
    p.p1 {margin: 0.0px 0.0px 0.0px 0.0px; font: 14.0px Menlo; color: #d4d4d4; -webkit-text-stroke: #d4d4d4; background-color: #171818}
    p.p2 {margin: 0.0px 0.0px 0.0px 0.0px; font: 14.0px Menlo; color: #d4d4d4; -webkit-text-stroke: #d4d4d4; background-color: #171818; min-height: 16.0px}
    span.s1 {font-kerning: none}
  </style>
</head>
<body>
<p class="p1"><span class="s1">const fetch = require('node-fetch');</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1">exports.handler = async (event) =&gt; {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>if (event.httpMethod !== 'POST') {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>return { statusCode: 405, body: 'Method Not Allowed' };</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>}</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>try {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>const { keyword } = JSON.parse(event.body);</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">         </span>if (!keyword) {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>return { statusCode: 400, body: JSON.stringify({ error: '키워드가 필요합니다.' }) };</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>}</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>const apiKey = process.env.GEMINI_API_KEY;</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>if (!apiKey) {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">             </span>return { statusCode: 500, body: JSON.stringify({ error: 'API 키가 서버에 설정되지 않았습니다.' }) };</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>}</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>const systemPrompt = "You are a creative assistant specializing in writing visually descriptive prompts for an AI image generator. Your goal is to provide 3 diverse and imaginative prompt ideas based on a user's keyword. You must respond ONLY with a valid JSON array of strings, where each string is a complete prompt idea. Do not include any other text, titles, or markdown formatting. For example: [\"A majestic dragon soaring through a galaxy filled with crystalline nebulae.\", \"A serene, ancient dragon sleeping coiled around a glowing cherry blossom tree.\", \"A playful baby dragon chasing glowing butterflies in an enchanted forest at dusk.\"]";</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>const userQuery = `Keyword: "${keyword}"`;</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>const payload = {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>contents: [{ parts: [{ text: userQuery }] }],</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>systemInstruction: { parts: [{ text: systemPrompt }] },</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>generationConfig: { responseMimeType: "application/json" },</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>};</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>const apiResponse = await fetch(apiUrl, {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>method: 'POST',</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>headers: { 'Content-Type': 'application/json' },</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>body: JSON.stringify(payload),</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>});</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>if (!apiResponse.ok) {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>const errorBody = await apiResponse.json().catch(() =&gt; ({}));</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>return { statusCode: 500, body: JSON.stringify({ error: errorBody?.error?.message || 'API 요청 실패' }) };</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>}</span></p>
<p class="p2"><span class="s1"><span class="Apple-converted-space">        </span></span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>const result = await apiResponse.json();</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text;</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>if (!rawText) {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>return { statusCode: 500, body: JSON.stringify({ error: 'API로부터 유효한 아이디어를 받지 못했습니다.' }) };</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>}</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>const ideas = JSON.parse(rawText);</span></p>
<p class="p2"><span class="s1"></span><br></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>return {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>statusCode: 200,</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">            </span>body: JSON.stringify({ ideas: ideas }),</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>};</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>} catch (error) {</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>console.error('Serverless function error:', error);</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">        </span>return { statusCode: 500, body: JSON.stringify({ error: error.message }) };</span></p>
<p class="p1"><span class="s1"><span class="Apple-converted-space">    </span>}</span></p>
<p class="p1"><span class="s1">};</span></p>
</body>
</html>
Ytext/htmlP    ( 7 U g } � � ���                           �