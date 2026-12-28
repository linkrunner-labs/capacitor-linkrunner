package io.linkrunner.capacitor

import org.json.JSONArray
import org.json.JSONObject

/** Turns JSON objects and arrays, at any depth, into the maps and lists the Android SDK can send. */
internal fun jsonObjectToMap(json: JSONObject): Map<String, Any> {
    val map = mutableMapOf<String, Any>()
    for (key in json.keys()) {
        map[key] = jsonValue(json.get(key))
    }
    return map
}

private fun jsonValue(value: Any): Any = when (value) {
    is JSONObject -> jsonObjectToMap(value)
    is JSONArray -> List(value.length()) { jsonValue(value.get(it)) }
    else -> value
}
