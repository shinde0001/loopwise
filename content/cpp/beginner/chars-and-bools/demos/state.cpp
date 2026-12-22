#include <iostream>

int main() {
    bool doors_locked = false;
    bool ready = doors_locked;
    doors_locked = true;
    std::cout << ready << " " << doors_locked << "\n";

    return 0;
}
