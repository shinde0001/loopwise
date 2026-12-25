#include <cassert>
#include <iostream>
#include <string>

std::string level(int wind) {
    if (wind >= 60) {
        return "stop";
    }
    if (wind >= 40) {
        return "slow";
    }
    return "normal";
}

int main() {
    assert(level(10) == "normal");
    assert(level(39) == "normal");
    assert(level(40) == "slow");
    assert(level(60) == "stop");
    std::cout << "level: all checks passed\n";
    return 0;
}
