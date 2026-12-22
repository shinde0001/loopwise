#include <iostream>

int load(int guests) {
    return guests * 80;
}

int load(int guests, int bags) {
    return load(guests) + bags * 15;
}

int main() {
    int small = load(2);
    int large = load(2, 4);
    std::cout << small << " " << large << "\n";
    return 0;
}
