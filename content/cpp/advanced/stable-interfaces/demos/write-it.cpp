#include <iostream>
#include <string>

struct GreetOptions {
    bool formal = false;
    std::string station = "Valley";
};

std::string greet(const std::string& name, GreetOptions options = {}) {
    std::string start = options.formal ? "Good evening, " : "Hello, ";
    return start + name + ", welcome to " + options.station;
}

int main() {
    std::cout << greet("Ana") << "\n";
    std::cout << greet("Ben", {.formal = true}) << "\n";
    std::cout << greet("Chen", {.station = "Summit"}) << "\n";
    return 0;
}
