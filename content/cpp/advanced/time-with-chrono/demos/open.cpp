#include <iostream>

bool too_quiet(int quiet, int limit) {
    return quiet > limit;
}

int main() {
    int quiet = 90;  // seconds, from the station
    int limit = 5;   // minutes, from the night shift
    std::cout << "quiet " << quiet << ", limit " << limit << "\n";
    std::cout << "too quiet: " << too_quiet(quiet, limit) << "\n";
    return 0;
}
