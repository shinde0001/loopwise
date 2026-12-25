#include <iostream>
#include <string>

void store(const std::string& s) {
    std::cout << "copy: " << s << "\n";
}
void store(std::string&& s) {
    std::cout << "take: " << s << "\n";
}

int main() {
    const std::string fixed = "Cleo";
    store(std::move(fixed));
    return 0;
}
