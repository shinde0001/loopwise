#include <iostream>

void add_guests(int& waiting, int more) {
    waiting = waiting + more;
}

int main() {
    int waiting = 0;
    int more = 0;
    while (std::cin >> more) {
        add_guests(waiting, more);
        std::cout << "Waiting: " << waiting << "\n";
    }
    return 0;
}
