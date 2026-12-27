#include <stdio.h>
#include <math.h>

int main(void) {
    /* degrees, notes paid out */
    const float a[2] = {30.0f, 2000.0f};     /* a healthy machine   */
    const float b[2] = {60.0f, 2050.0f};     /* a hot machine       */
    const float c[2] = {31.0f, 2100.0f};     /* the machine we test */

    printf("not scaled: to a %.0f, to b %.0f\n",
           fabsf(c[0] - a[0]) + fabsf(c[1] - a[1]),
           fabsf(c[0] - b[0]) + fabsf(c[1] - b[1]));
    /* In spreads: 2 degrees and 1000 notes. */
    printf("scaled:     to a %.2f, to b %.2f\n",
           fabsf(c[0] - a[0]) / 2 + fabsf(c[1] - a[1]) / 1000,
           fabsf(c[0] - b[0]) / 2 + fabsf(c[1] - b[1]) / 1000);
    return 0;
}
