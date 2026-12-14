#include <stdio.h>

void visit(void) {
    int visitors = 0;
    visitors = visitors + 1;
    printf("Visitor %d\n", visitors);
}

int main(void) {
    visit();
    visit();
    visit();
    return 0;
}
