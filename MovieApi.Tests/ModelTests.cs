using MovieApi.Models;
using Xunit;

namespace MovieApi.Tests
{
    public class ModelTests
    {
        [Fact]
        public void Genre_GetDescription_Action_ReturnsBoyevik()
        {
            var genre = new Genre { Name = "Action" };
            var desc = genre.GetDescription();
            Assert.Contains("Боевик", desc);
        }

        [Fact]
        public void Genre_GetDescription_Drama_ReturnsDrama()
        {
            var genre = new Genre { Name = "Drama" };
            var desc = genre.GetDescription();
            Assert.Contains("Драма", desc);
        }

        [Fact]
        public void Genre_IsSerious_Drama_ReturnsTrue()
        {
            var genre = new Genre { Name = "Drama" };
            Assert.True(genre.IsSerious());
        }

        [Fact]
        public void Genre_IsSerious_Comedy_ReturnsFalse()
        {
            var genre = new Genre { Name = "Comedy" };
            Assert.False(genre.IsSerious());
        }

        [Fact]
        public void Movie_GetDiscountedPrice_10Percent_ReturnsCorrect()
        {
            var movie = new Movie { Price = 1000 };
            var discounted = movie.GetDiscountedPrice(10);
            Assert.Equal(900, discounted);
        }

        [Fact]
        public void Movie_GetDiscountedPrice_InvalidPercent_Throws()
        {
            var movie = new Movie { Price = 1000 };
            Assert.Throws<ArgumentException>(() => movie.GetDiscountedPrice(150));
        }

        [Fact]
        public void Movie_IsOld_Year1990_ReturnsTrue()
        {
            var movie = new Movie { Year = 1990 };
            Assert.True(movie.IsOld());
        }

        [Fact]
        public void Movie_IsOld_Year2010_ReturnsFalse()
        {
            var movie = new Movie { Year = 2010 };
            Assert.False(movie.IsOld());
        }

        [Fact]
        public void Movie_GetAge_Year2000_ReturnsCurrentAge()
        {
            var movie = new Movie { Year = 2000 };
            var expected = DateTime.Now.Year - 2000;
            Assert.Equal(expected, movie.GetAge());
        }

        [Fact]
        public void Review_IsPositive_Rating8_ReturnsTrue()
        {
            var review = new Review { Rating = 8 };
            Assert.True(review.IsPositive());
        }

        [Fact]
        public void Review_IsNegative_Rating2_ReturnsTrue()
        {
            var review = new Review { Rating = 2 };
            Assert.True(review.IsNegative());
        }

        [Fact]
        public void Review_GetRatingText_Rating10_ReturnsShedevr()
        {
            var review = new Review { Rating = 10 };
            Assert.Equal("Шедевр", review.GetRatingText());
        }

        [Fact]
        public void Review_GetRatingText_Rating1_ReturnsUzhasno()
        {
            var review = new Review { Rating = 1 };
            Assert.Equal("Ужасно", review.GetRatingText());
        }
    }
}