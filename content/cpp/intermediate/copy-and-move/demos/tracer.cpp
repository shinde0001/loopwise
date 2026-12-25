#include <iostream>
#include <utility>
#include <vector>

class Tracer {
public:
    Tracer() = default;
    Tracer(const Tracer&) { std::cout << "  copy\n"; }
    Tracer(Tracer&&) noexcept { std::cout << "  move\n"; }
};

struct Log {
    std::vector<int> winds{40, 55};
    Tracer tracer;
};

void by_value(Log log) { std::cout << "  sees " << log.winds.size() << "\n"; }
void by_reference(const Log& log) { std::cout << "  sees " << log.winds.size() << "\n"; }

Log make() {
    Log fresh;
    fresh.winds.push_back(60);
    return fresh;
}

int main() {
    Log a;
    std::cout << "Log b = a;\n";
    Log b = a;
    std::cout << "by_value(a);\n";
    by_value(a);
    std::cout << "by_reference(a);\n";
    by_reference(a);
    std::cout << "Log c = make();\n";
    Log c = make();
    std::cout << "Log d = std::move(a);\n";
    Log d = std::move(a);
    return 0;
}
