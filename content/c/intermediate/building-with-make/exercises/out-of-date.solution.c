#include <stdio.h>

/* target: the time of the target file, or 0 if it does not exist.
   deps: the times of its n prerequisites. */
int needs_rebuild(int target, const int deps[], int n) {
    if (target == 0) {
        return 1;
    }
    for (int i = 0; i < n; i++) {
        if (deps[i] > target) {
            return 1;
        }
    }
    return 0;
}

int main(void) {
    int target;
    int n;
    int deps[20];
    scanf("%d %d", &target, &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &deps[i]);
    }
    printf("%s\n", needs_rebuild(target, deps, n) ? "rebuild" : "up to date");
    return 0;
}
