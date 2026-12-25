#include <iostream>
#include <string>
#include <utility>
#include <vector>

class GateKey {
public:
    explicit GateKey(int gate) : gate_(gate) {}
    ~GateKey() {
        give_back();
    }
    GateKey(const GateKey&) = delete;
    GateKey& operator=(const GateKey&) = delete;
    GateKey(GateKey&& other) noexcept : gate_(std::exchange(other.gate_, 0)) {}
    GateKey& operator=(GateKey&& other) noexcept {
        if (this != &other) {
            give_back();
            gate_ = std::exchange(other.gate_, 0);
        }
        return *this;
    }
    int gate() const {
        return gate_;
    }

private:
    void give_back() {
        if (gate_ != 0) {
            std::cout << "gate " << gate_ << ": key back\n";
        }
    }
    int gate_ = 0;
};

struct Guard {
    std::string name_;
    GateKey key_;
};

int main() {
    Guard ana{"Ana", GateKey(4)};
    Guard next = std::move(ana);
    std::cout << next.name_ << " holds gate " << next.key_.gate() << "\n";
    std::cout << "the old guard holds gate " << ana.key_.gate() << "\n";
    return 0;
}
