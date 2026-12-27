#include <stdio.h>
#include <string.h>
#include <ctype.h>

int main(void) {
    const char *written[4] = {"station", "Station", "STATION", "station"};
    int as_written = 0, in_small_letters = 0;
    for (int i = 0; i < 4; i++) {
        char small[16];
        int c = 0;
        for (; written[i][c] != '\0'; c++) {
            small[c] = (char)tolower((unsigned char)written[i][c]);
        }
        small[c] = '\0';
        as_written += strcmp(written[i], "station") == 0;
        in_small_letters += strcmp(small, "station") == 0;
    }
    printf("as written: %d of 4 found\n", as_written);
    printf("in small letters: %d of 4 found\n", in_small_letters);
    return 0;
}
