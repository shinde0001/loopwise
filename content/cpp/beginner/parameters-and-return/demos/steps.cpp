#include <iostream>

int load(int guests, int bags) {
    int people = guests * 80;
    int luggage = bags * 15;
    return people + luggage;
}

int main() {
    int morning = load(10, 4);
    int noon = load(20, 0);
    std::cout << morning + noon << "\n";
    return 0;
}
