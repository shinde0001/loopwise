#include <iostream>

int main() {
    int wind = 15;
    int load = 2100;
    bool doorClosed = false;

    if (wind <= 60 && load <= 2400 && doorClosed) {
        std::cout << "Drive\n";
    } else {
        std::cout << "Wait\n";
    }

    if (wind > 60 || load > 2400) {
        std::cout << "Call Edda\n";
    }

    if (!doorClosed) {
        std::cout << "Close the door\n";
    }

    return 0;
}
