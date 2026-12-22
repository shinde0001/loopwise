#include <iostream>

void announce(int car) {
    std::cout << "Car " << car << ", please board\n";
}

int main() {
    announce(1);
    announce(2);
    int last = 24;
    announce(last);
    announce(last - 1);
    return 0;
}
