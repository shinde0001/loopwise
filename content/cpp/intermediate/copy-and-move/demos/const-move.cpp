#include <iostream>
#include <utility>
#include <vector>

class Tracer {
public:
    Tracer() = default;
    Tracer(const Tracer&) { std::cout << "copy\n"; }
    Tracer(Tracer&&) noexcept { std::cout << "move\n"; }
};

struct Log {
    std::vector<int> winds{40, 55};
    Tracer tracer;
};

int main() {
    const Log a;
    Log b = std::move(a);
    std::cout << "a still has " << a.winds.size() << " winds\n";
    return 0;
}
