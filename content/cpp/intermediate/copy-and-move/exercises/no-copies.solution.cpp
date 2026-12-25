#include <iostream>
#include <vector>

class Tracer {
public:
    Tracer() = default;
    Tracer(const Tracer&) { std::cout << "copy\n"; }
};

class Log {
public:
    void add(int wind) { winds_.push_back(wind); }
    const std::vector<int>& winds() const { return winds_; }

private:
    std::vector<int> winds_;
    Tracer tracer_;
};

void add_wind(Log& log, int wind) {
    log.add(wind);
}

void print(const Log& log) {
    std::cout << "winds:";
    for (int w : log.winds()) {
        std::cout << " " << w;
    }
    std::cout << "\n";
}

int total(const Log& log) {
    int sum = 0;
    for (int w : log.winds()) {
        sum += w;
    }
    return sum;
}

int main() {
    Log log;
    int wind = 0;
    while (std::cin >> wind) {
        add_wind(log, wind);
    }
    print(log);
    std::cout << "total: " << total(log) << "\n";
    return 0;
}
