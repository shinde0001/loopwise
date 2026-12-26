enum Route {
    Stop(String, Box<Route>),
    End,
}

fn count(route: &Route) -> u32 {
    match route {
        Route::Stop(name, next) => {
            println!("{}", name);
            1 + count(next)
        }
        Route::End => 0,
    }
}

fn main() {
    let route = Route::Stop(
        String::from("North Pier"),
        Box::new(Route::Stop(String::from("Ash Bay"), Box::new(Route::End))),
    );
    println!("{} stops", count(&route));
}
