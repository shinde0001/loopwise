#include <iostream>
#include <map>
#include <string>

void show(const std::map<std::string, int>& guests) {
    std::cout << guests["valley"] << "\n";
}

int main() {
    show({{"valley", 12}});
    return 0;
}
