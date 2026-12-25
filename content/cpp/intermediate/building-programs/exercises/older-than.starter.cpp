#include <iostream>
#include <string>

struct Part {
    std::string name;
    int source_time = 0;
    int object_time = 0;  // 0: there is no object file yet
};

int main() {
    int header_time = 0;
    std::cin >> header_time;
    Part p;
    while (std::cin >> p.name >> p.source_time >> p.object_time) {
        std::cout << p.name << ": ok\n";
    }
    return 0;
}
