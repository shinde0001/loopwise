#include <iostream>
#include <string>

struct Part {
    std::string name;
    int source_time = 0;
    int object_time = 0;  // 0: there is no object file yet
};

std::string state(const Part& p, int header_time) {
    if (p.object_time == 0) {
        return "missing";
    }
    if (p.object_time < p.source_time || p.object_time < header_time) {
        return "old";
    }
    return "ok";
}

int main() {
    int header_time = 0;
    std::cin >> header_time;
    Part p;
    int count = 0;
    while (std::cin >> p.name >> p.source_time >> p.object_time) {
        std::string s = state(p, header_time);
        std::cout << p.name << ": " << s << "\n";
        if (s != "ok") {
            count++;
        }
    }
    std::cout << "To compile: " << count << "\n";
    return 0;
}
