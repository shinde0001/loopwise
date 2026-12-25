#include <iostream>

class GateKey {
public:
    explicit GateKey(int gate) : gate_(gate) {}
    ~GateKey() {
        std::cout << "gate " << gate_ << ": key back\n";
    }
    int gate() const {
        return gate_;
    }

private:
    int gate_ = 0;
};

int main() {
    GateKey key(1);
    GateKey second = key;
    std::cout << "two guards hold gate " << key.gate() << " and gate " << second.gate() << "\n";
    return 0;
}
