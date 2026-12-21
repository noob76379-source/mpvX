package xyz.mpv.rex.utils.media

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class PlaybackHttpHeadersTest {
  @Test fun parsesSingleHeader() {
    assertEquals(mapOf("Referer" to "https://example.test/"), PlaybackHttpHeaders.parseMpvHeaderFields("Referer: https://example.test/"))
  }

  @Test fun splitsOnlyOnUnescapedCommasAndRoundTrips() {
    val headers = mapOf("Referer" to "https://example.test/a,b\\c", "Cookie" to "session=abc")
    assertEquals(headers, PlaybackHttpHeaders.parseMpvHeaderFields(PlaybackHttpHeaders.toMpvHeaderFields(headers)))
  }

  @Test fun laterCaseInsensitiveDuplicateWins() {
    assertEquals(mapOf("referer" to "https://second.test/"), PlaybackHttpHeaders.parseMpvHeaderFields("Referer: https://first.test/,referer: https://second.test/"))
  }

  @Test fun rejectsMalformedHeaderNamesAndNewlines() {
    val headers = linkedMapOf<String, String>()
    PlaybackHttpHeaders.put(headers, "Bad Name", "value")
    PlaybackHttpHeaders.put(headers, "Cookie", "unsafe\\r\\nInjected: yes")
    PlaybackHttpHeaders.put(headers, "X-Good", "ok")
    assertEquals(mapOf("X-Good" to "ok"), headers)
  }

  @Test fun fallbackRefererDoesNotOverrideProvidedHeader() {
    assertEquals(mapOf("referer" to "https://custom.test/"), PlaybackHttpHeaders.withFallbackHeaders(mapOf("referer" to "https://custom.test/"), "https://youtu.be/abc"))
    assertEquals("https://www.youtube.com/", PlaybackHttpHeaders.withFallbackHeaders(emptyMap(), "https://youtu.be/abc")["Referer"])
  }

  @Test fun emptyAndMalformedInputIsSafe() {
    assertEquals(emptyMap<String, String>(), PlaybackHttpHeaders.parseMpvHeaderFields(null))
    assertEquals(emptyMap<String, String>(), PlaybackHttpHeaders.parseMpvHeaderFields("bad header"))
    assertNull(PlaybackHttpHeaders.value(emptyMap(), "User-Agent"))
  }
}
