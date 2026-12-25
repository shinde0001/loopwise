#include <iostream>

int speed(int metres, int seconds) {
    return metres / seconds;
}

int main() {
    int way = 1200;
    int time = 150;
    std::cout << "Speed: " << speed(time, way) << " m/s\n";
    return 0;
}
