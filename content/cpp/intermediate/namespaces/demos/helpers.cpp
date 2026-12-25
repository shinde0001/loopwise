// file: valley.cpp
namespace {
    int round_down(int metres) {
        return metres / 100 * 100;
    }
}

int valley_length() {
    return round_down(2480);
}
// file: north.cpp
namespace {
    int round_down(int metres) {
        return metres / 1000 * 1000;
    }
}

int north_length() {
    return round_down(3710);
}
// file: main.cpp
#include <iostream>

int valley_length();
int north_length();

int main() {
    std::cout << valley_length() << " " << north_length() << "\n";
    return 0;
}
