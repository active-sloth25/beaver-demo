# Use the official lightweight Apache HTTP Server image
FROM 541971055918.dkr.ecr.eu-west-1.amazonaws.com/httpd:2.4

# Set working directory
WORKDIR /app

# Copy the built app into Apache's document root
COPY ./dist/broker-fe-v2/browser/ /usr/local/apache2/htdocs/

# Copy custom .htaccess for React Router support
COPY .htaccess /usr/local/apache2/htdocs/.htaccess

# Copy httpd.conf
COPY httpd.conf /usr/local/apache2/conf/httpd.conf

# Expose port 80 for HTTP traffic
EXPOSE 80
