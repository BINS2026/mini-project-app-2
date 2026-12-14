import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingCart } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCategory } from "@/types/ecommerce";
import { useCartStore } from "@/store/useCartStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Electronics",
  "Home & Living",
  "Everyday Essentials",
];

export function ProductListPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");

  const addItem = useCartStore((state) => state.addItem);

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header & Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Browse Products</h1>
          <p className="text-sm text-muted-foreground">
            Quality brand new and pre-loved finds ready to ship.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-lg border border-dashed py-12 text-center">
          <p className="text-muted-foreground">
            No products match your search or filter.
          </p>
          <Button
            variant="link"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
          >
            Reset filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="flex flex-col overflow-hidden">
              <Link to={`/product/${product.id}`} className="block overflow-hidden">
                <img
                  src={product.imageUrl}
                  alt={product.title}
                  className="h-48 w-full object-cover transition-transform duration-200 hover:scale-105"
                />
              </Link>

              <CardHeader className="space-y-2 pb-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="secondary">{product.category}</Badge>
                  <Badge
                    variant={
                      product.condition === "Brand New" ? "default" : "outline"
                    }
                  >
                    {product.condition}
                  </Badge>
                </div>

                <CardTitle className="line-clamp-1 text-base">
                  <Link
                    to={`/product/${product.id}`}
                    className="hover:underline"
                  >
                    {product.title}
                  </Link>
                </CardTitle>
              </CardHeader>

              <CardContent className="flex-1 pb-3">
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {product.description}
                </p>
              </CardContent>

              <CardFooter className="flex items-center justify-between border-t pt-4">
                <div>
                  <p className="text-lg font-bold">
                    ₱{product.price.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {product.stock} in stock
                  </p>
                </div>

                <Button
                  size="sm"
                  onClick={() => addItem(product)}
                  disabled={product.stock === 0}
                  className="gap-1.5"
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}