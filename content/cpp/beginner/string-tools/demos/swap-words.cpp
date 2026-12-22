#include <iostream>
#include <string>

int main() {
    std::string sign = "The valley station is open";
    std::string old = "open";
    std::size_t at = sign.find(old);
    if (at != std::string::npos) {
        sign.replace(at, old.size(), "closed");
    }
    std::cout << sign << "\n";
    return 0;
}
