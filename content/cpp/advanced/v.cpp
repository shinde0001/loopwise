#include <variant>
#include <iostream>
struct A{};struct B{};
struct S{ void operator()(const A&) const {} };
int main(){ std::variant<A,B> v = A{}; std::visit(S{}, v); }
