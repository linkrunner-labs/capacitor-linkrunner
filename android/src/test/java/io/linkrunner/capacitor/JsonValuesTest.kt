package io.linkrunner.capacitor

import com.google.gson.Gson
import com.google.gson.JsonParser
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Test

class JsonValuesTest {

    private fun sent(json: String): String = Gson().toJson(jsonObjectToMap(JSONObject(json)))

    private fun assertSentUnchanged(json: String) =
        assertEquals(JsonParser.parseString(json), JsonParser.parseString(sent(json)))

    @Test
    fun `a list of ids stays a list`() = assertSentUnchanged("""{"content_ids":["product_123","product_456"]}""")

    @Test
    fun `a list of objects stays a list of objects`() =
        assertSentUnchanged("""{"contents":[{"id":"product_123","quantity":2,"item_price":49.5}]}""")

    @Test
    fun `objects and lists inside each other keep their shape`() =
        assertSentUnchanged("""{"a":{"b":[1,[2,{"c":[true,"x"]}]],"d":{"e":{}}},"f":[]}""")

    @Test
    fun `plain values are sent as before`() =
        assertSentUnchanged("""{"name":"x","count":42,"big":9007199254740992,"price":0.1,"ok":false}""")

    @Test
    fun `a null inside a list keeps its place`() {
        val list = jsonObjectToMap(JSONObject("""{"ids":["a",null,"b"]}"""))["ids"] as List<*>
        assertEquals(listOf("a", JSONObject.NULL, "b"), list)
    }
}
