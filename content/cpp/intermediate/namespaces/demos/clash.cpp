// file: valley.cpp
int max_speed() {
    return 10;
}
// file: north.cpp
int max_speed() {
    return 8;
}
// file: main.cpp
#include <iostream>

int max_speed();

int main() {
    std::cout << max_speed() << "\n";
    return 0;
}
