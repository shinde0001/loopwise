#include <stdio.h>

struct slip {
    int label;
    int year_of_birth;      /* 0 = not written on the slip */
    const char *place;
};

int main(void) {
    struct slip slips[6] = {
        {0, 1961, "city"}, {1, 1988, "city"}, {7, 1975, "city"},
        {0, 0, "post"},    {7, 0, "post"},    {7, 0, "post"},
    };
    int kept = 0, kept_post = 0;
    for (int i = 0; i < 6; i++) {
        if (slips[i].year_of_birth != 0) {
            kept++;
            kept_post += slips[i].place[0] == 'p';
        }
    }
    printf("kept %d of 6 slips, %d of them by post\n", kept, kept_post);
    return 0;
}
