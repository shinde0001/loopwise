#include <stdio.h>

struct commit {
    int id;
    int parent;
};

static struct commit history[10];
static int count = 0;

static int commit(int parent) {
    history[count].id = 100 + count;
    history[count].parent = parent;
    return count++;
}

static int is_ancestor(int a, int b) {
    for (int i = b; i >= 0; i = history[i].parent) {
        if (i == a) {
            return 1;
        }
    }
    return 0;
}

int main(void) {
    int main_tip = commit(-1);
    main_tip = commit(main_tip);
    int fix_tip = main_tip;
    fix_tip = commit(fix_tip);
    printf("main can fast-forward to fix: %d\n", is_ancestor(main_tip, fix_tip));
    main_tip = commit(main_tip);
    printf("main can fast-forward to fix: %d\n", is_ancestor(main_tip, fix_tip));
    return 0;
}
