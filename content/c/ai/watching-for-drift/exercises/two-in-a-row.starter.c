#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int not_sure, week = 0, alarm = 0;
    const int usual = 4;
    while (scanf("%d", &not_sure) == 1) {
        week++;
        bool strange = not_sure > 2 * usual;
        /* One strange week is enough here. It should take two, one after the other. */
        if (strange && alarm == 0) {
            alarm = week;
        }
    }
    if (alarm > 0) {
        printf("alarm in week %d\n", alarm);
    } else {
        printf("no alarm in %d weeks\n", week);
    }
    return 0;
}
