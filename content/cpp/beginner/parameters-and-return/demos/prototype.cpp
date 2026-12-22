#include <iostream>

int load(int guests, int bags);

int main() {
    std::cout << load(10, 4) << "\n";
    return 0;
}

int load(int guests, int bags) {
    return guests * 80 + bags * 15;
}
