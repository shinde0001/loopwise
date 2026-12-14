/* Linked into every student program: without this, output printed just before
   a crash would be stuck in a buffer and the student would never see it. */
#include <stdio.h>
__attribute__((constructor)) static void loopwise_unbuffer(void) {
    setvbuf(stdout, NULL, _IONBF, 0);
}
