#include <iostream>

// 0 = stopped, 1 = slow, 2 = normal
int max_speed(int mode) {
    if (mode == 1) {
        return 4;
    }
    if (mode == 2) {
        return 8;
    }
    return 0;
}

int main() {
    int mode = 3;
    std::cout << "Mode " << mode << ": " << max_speed(mode) << " m/s\n";
    return 0;
}
