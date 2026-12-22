#include <iostream>

void add_guests(int& waiting, int more) {
    waiting = waiting + more;
}

int main() {
    add_guests(10, 5);
    return 0;
}
