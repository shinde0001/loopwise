#include <iostream>
#include <memory>

class Station;

class Cabin {
public:
    ~Cabin() { std::cout << "Cabin gone\n"; }
    std::shared_ptr<Station> station_;
};

class Station {
public:
    ~Station() { std::cout << "Station gone\n"; }
    std::shared_ptr<Cabin> cabin_;
};

int main() {
    auto s = std::make_shared<Station>();
    auto c = std::make_shared<Cabin>();
    s->cabin_ = c;
    c->station_ = s;
    std::cout << "End of main\n";
    return 0;
}
