#include <iostream>
#include <string>
#include <thread>

void announce(std::string station, int minutes) {
    std::cout << station << ": next cabin in " << minutes << " minutes\n";
}

int main() {
    std::thread t(announce, "Valley", 4);
    t.join();
    return 0;
}
