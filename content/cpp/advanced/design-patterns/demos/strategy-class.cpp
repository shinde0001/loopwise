#include <iostream>
#include <memory>

class Pricing {
public:
    virtual ~Pricing() = default;
    virtual int price(int base) const = 0;
};

class ChildPricing : public Pricing {
public:
    int price(int base) const override { return base / 2; }
};

class Counter {
public:
    explicit Counter(std::unique_ptr<Pricing> pricing) : pricing_(std::move(pricing)) {}
    int sell(int base) const { return pricing_->price(base); }

private:
    std::unique_ptr<Pricing> pricing_;
};

int main() {
    Counter counter(std::make_unique<ChildPricing>());
    std::cout << "Child ticket: " << counter.sell(40) << "\n";
    return 0;
}
