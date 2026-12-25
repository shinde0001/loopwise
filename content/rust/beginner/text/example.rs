fn main() {
    let company = "Lake Line";
    let mut route = String::from("North Pier");
    route.push_str(" -> Ash Bay");
    route.push_str(" -> Old Mill");
    let title = format!("{}: ferry 3", company);
    println!("{}", title);
    println!("Route: {}", route);
    println!("Length: {}", route.len());
    println!("{}", company.to_uppercase());
}
